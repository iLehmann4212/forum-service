import userAccountService from "../services/userAccount.service.js";

class UserAccountController {
    //todo witjout login vhange password + router + validator дописать методы для аккаунта + описать модель

    async register(req, res, next) {
        try {
            const user = await userAccountService.register(req.body);
            return res.status(201).json(user);
        } catch (error) {
            return next(error);
        }
    }

    //async getUser(req, res, next) {}

    async deleteUser(req, res, next) {
        try {
            const {user} = req.params;
            const userDel = await userAccountService.deleteUser(user);
            return res.status(200).json(userDel);
        } catch (error) {
            next(error);
        }
    }

    async updateUser(req, res, next) {
        try {
            const {user} = req.params;
            const updateData = req.body;
            const userUpdate = await userAccountService.updateUser(user, updateData);
            return res.status(200).json(userUpdate);
        } catch (error) {
            next(error);
        }
    }

    async changeRole(req, res, next) {
        try {
            const { user, role } = req.params;
            let action = null;
            if (req.method === "PATCH") {
                action = "add";
            } else if (req.method === "DELETE") {
                action = "remove";
            }
            const updatedUser = await userAccountService.changeRole(user, role, action);
            return res.status(200).json(updatedUser);
        } catch (error) {
            next(error);
        }
    }

    //async changePassword(req, res, next) {}
}

export default new UserAccountController();
