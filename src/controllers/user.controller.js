import { addNewUser, checkCredentials } from "../services/user.service.js";

export const loginUser = async (req, res) => {
    const isUserLogged = await checkCredentials(req.body);
    if (!isUserLogged.success) {
        return res.status(401).json({ ...isUserLogged })
    }
    return res.status(200).json({ ...isUserLogged });
}

export const registerUser = async (req, res) => {
    const isUserAdded = await addNewUser(req.body);
    if (!isUserAdded.success) {
        return res.status(409).json({ ...isUserAdded });
    }
    return res.status(409).json({ ...isUserAdded });
}