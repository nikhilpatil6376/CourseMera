import Contact from "../models/contact.model.js";
import AppError from "../utils/appError.js";
import sendEmail from "../utils/sendEmail.js";

export const addContact = async (req, res, next) => {
    try {
        const { name, email, message } = req.body;

        if(!name || !email || !message) {
            return next(new AppError("All fields are required", 400));
        }

        const contact = await Contact.create({ name, email, message });

        await contact.save();

        sendEmail(email, message , `Hii ${name} for more detail you can contact on Mobile No: 9499075398`);

        res.status(200).send({
            success: true,
            message: "Contact Detailed Submitted Successfull!",
            contact,
        });
    } catch (e) {
        return next(
            new AppError(e.message, 500)
        )
    }
};