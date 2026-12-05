import mongoose from 'mongoose';
import environment from '../config/environment.js';
import bcrypt from 'bcrypt';

const UserSchema = mongoose.Schema(
    {
        name: {
            type: String,
            maxLength: 64,
            require: [true, 'name is require'],
        },
        username: {
            type: String,
            minLength: 4,
            maxLenght: 64,
            lowercase: true,
            unique: [true, 'this username already exist'],
            require: [true, 'username is require'],
        },
        email: {
            type: String,
            unique: [true, 'this email already exist'],
            match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/],
            require: [true, 'email is require'],
            lowercase: true,
        },
        phoneNumber: {
            type: String,
            unique: true,
            match: [/^09\d{9}$/],
        },
        role: {
            type: String,
            enum: ['USER', 'ADMIN'],
            default: 'USER',
        },
        password: {
            type: String,
            minLength: 8,
            require: [true, 'password is require'],
        },
        courses: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Order',
            },
        ],
        otp: {
            type: Number,
            default: Math.floor(Math.random() * (99999 - 10000 + 1)) + 10000,
        },
        verified: {
            type: Boolean,
            default: false,
        },
    },
    { timestamps: true },
);

UserSchema.pre('save', async function () {
    if (!this.isModified('password')) return null;

    const salt = await bcrypt.genSalt(environment.bcrypt_salt_factor);
    const hash = await bcrypt.hash(this.password, salt);
    this.password = await hash;
});

UserSchema.methods.comparePassword = async function (password) {
    const isTrue = await bcrypt.compare(password, this.password);
    return isTrue;
};

const User = mongoose.model('user', UserSchema);

export default User;
