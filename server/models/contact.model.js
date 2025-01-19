import { model, Schema } from 'mongoose';

const contactSchema = new Schema({
    name:{
        type: String,
        required: [true, "Name is required"],
        trim: true,
    },
    email: {
        type: String,
        required: [true, "Email is Required"],
        lowercase: true,
        trim: true,
        unique: false,
    },
    message: {
        type: String,
        required: [true, "Message is required"],   
    },
},
{
    timestamps: true,
});

const Contact = model('Contact', contactSchema);

export default Contact;