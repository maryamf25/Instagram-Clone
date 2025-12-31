
const mongoose = require('mongoose');

// Define the User schema
const UserSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
    },
    fullname: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    profilePicture: {
        type: String,
        default: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBw0OEBAPDg4PDRAPDQ0NDw0PDQ8NDw8NFREWFhUSExMYHiggGBolGxMVITEhJSkrLi4uFx8zODMsNygtLjcBCgoKBQUFDgUFDisZExkrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrK//AABEIAOEA4QMBIgACEQEDEQH/xAAaAAEAAwEBAQAAAAAAAAAAAAAAAwQFAgEH/8QAMBABAQABAgQFAgQGAwAAAAAAAAECAxEEMUFxBRIhUYEysSJhksFCUqHR8PFygpH/xAAUAQEAAAAAAAAAAAAAAAAAAAAA/8QAFBEBAAAAAAAAAAAAAAAAAAAAAP/aAAwDAQACEQMRAD8A+ogAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA7mlneWOX6aDgd3Rz/AJcv01xf86AAAAAAAAAAAAAAAAAAAAAAAA608LldseYPMcbbtPW+y9oeH9c7/wBYs8Pw+OE9OfW+6eAj09HHHlJPhJsAGzjPTxvOS/DsBR1vD5fXG7X26KGphcbtlNq3UWroY5zazt+QMUSa+lcLtfi+8RgAAAAAAAAAAAAAAAAAANXgdDy4736r/SKHCafmzk6T1rYgPQAAAAAAAQcVoTPHbrOV/Zj2N+srxDT2y3nLL1+QVQAAAAAAAAAAAAAAAAAXvC8fqvaNFS8L+nLvPsugAAAAAAAAKXieP4Zfarqr4j9F7wGUAAAAAAAAAAAAAAAAAC/4Zl9U7VoMbg9Ty5y9L6VswAAAAAAAABT8Ty/DJ75LjK8Q1N8tt95j6fIKoAAAAAAAAAAAAAAAAADV4HiPPjtfqx59vdlOtLUuN3nMG6IOH18c56c+sTgAAAAAj1tXHCb34nWg54rWmGO/W+knvWNbv63rzv5pNfWud3vxPZGAAAAAAAAAAAAAAAAAAAAD3HKy7y7Ve0ePnLOfMUAG5p6mOX05S9r+ztgb/wCcnc1s5yyy/wDaDcc554487J3uzGuvqfz5fqqO0GjrcfjPTGb/AJ9FDU1Lld7d3IAAAAAAAAAAAAAAAAAAAAACbR4bPPlNp73kCF7jLeU37erT0uBwnP8AF9lnHGTlJAZGPC6l5YX52n3dzgdT2k+Y1dnoMq8Bqe0vyjy4XUn8F+Nr9my8BhZY2c5Z3mzxvXGXnJVbV4LDLlPLfyBlCxrcJnj08095+6uAAAAAAAAAAAAAAAAA9xxtu0m99nunjbdpN61eF4aYT3vWgi4fgpPXP1vt0i5I9AAAAAAAAAebKvEcHMvWbY3+lWwGFqYXG7WbX7uWzr6Ezm159KydbTuN2v8AuA4AAAAAAAAAAAABb8O0fNfNeWPLuC1wXD+Sb3nfXt+S0QAAAAAAAAAAAAAQcXoTPHbrzlTgMHKbWy+m3R4v+JaPLOdsv7qAAAAAAAAAAAEbXD6flxk/L17svg8d88e+7YgPQAAAAAAAAAAAAAAAc6mMssvKzZiamHltl5y7N2srxHHbPvICqAAAAAAAAACbhMts8e7YjBl9m1w2rM8ZZ89wSgAAAAAAAAAAAAAAAMnxC/j7ST5aernMZbejF1M7lbb1u4OQAAAAAAAAAF/wn+Pvj9noC+AAAAAAAAAAAAAAACn4p9E/54sz+9AAAAAAAH//2Q==',
    },
    bio: {
        type: String,
        default: '',
    },
    following:[{
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User',
          required: true
        }],
    followers:[{
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User',
          required: true
        }]
}  ,{ timestamps: true });

const User = mongoose.model('User', UserSchema);
module.exports = User;
