import mongoose from 'mongoose';
const data = new mongoose.Schema({
    fullName: String,
    email: String,
    username: String,
    password: String,
})

const UserAuthModel = mongoose.models.user || mongoose.model('user', data);
export default UserAuthModel;