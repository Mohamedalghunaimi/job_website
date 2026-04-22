const { model } = require('mongoose');
const { User } = require('../models/user.model');
var GoogleStrategy = require('passport-google-oauth20').Strategy;
require("dotenv").config()
const googlePassport = (passport)=> {
    passport.use(new GoogleStrategy({
    clientID: process.env.client_id,
    clientSecret: process.env.client_secret,
    callbackURL: "http://localhost:5000/api/auth/google/callback"
    },async(accessToken, refreshToken, profile, done)=> {
        try {
            const user = await User.findOne({email:profile._json.email})
            if(user) {
                return done(null,user)
            }
            const newUser = new User({
                email:profile._json.email,
                name:profile.displayName,
                image:profile._json.picture
            })
            const savedUser = await newUser.save();
            done(null,savedUser)
        } catch (error) {
            done(error,false)
        }
    }))
    passport.serializeUser(function(user, done) {
    done(null, user.id);
    });
    passport.deserializeUser(async function(id, done) {
        try {
            const user = await User.findById(id)
            done(null,user)
        } catch (error) {
            done(error,false)
        }
    });
}
module.exports= {
    googlePassport
}
