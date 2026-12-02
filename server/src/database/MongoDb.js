import mongoose from 'mongoose';

const MongoDb = async (uri) => {
    mongoose
        .connect(uri)
        .then(() => {
            console.log('MongoDb : Connected successfully');
        })
        .catch((err) => console.log(err));
};

export default MongoDb;
