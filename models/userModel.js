const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// User schema for authenticating clients.  A username is required and
// must be unique.  Email is optional but helps for contact or
// notification features.  Passwords are hashed before saving.  Users
// can own custom resources which are stored in the Publication
// collection with a reference to the user ID.
const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: [true, 'Please provide a username'],
      unique: true,
      trim: true,
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: [true, 'Please provide a password'],
      minlength: 6,
      select: false,
    },
    passwordChangedAt: Date,
  },
  {
    timestamps: true,
  },
);

// Hash the password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.methods.checkPassword = async function (candidate, userPassword) {
  return await bcrypt.compare(candidate, userPassword);
};

userSchema.methods.changedPasswordAfter = function (JWTTimestamp) {
  if (this.passwordChangedAt) {
    const changedTimestamp = parseInt(this.passwordChangedAt.getTime() / 1000, 10);
    return JWTTimestamp < changedTimestamp;
  }
  // Password not changed
  return false;
};

const User = mongoose.model('User', userSchema);
module.exports = User;