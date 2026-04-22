const { User } = require('../models/user.model');
const bcrypt = require("bcryptjs")
const LocalStrategy = require('passport-local').Strategy;

const localPassport = async(passport) => {
    passport.use(new LocalStrategy({
        usernameField:"email",
        passwordField:"password"
    },async(email,password,done)=> {
        try {
            const user = await User.findOne({email})
            if(!user) {
                return done(null,false,{message:"you must sign up before"})
            }
            const isMatch = await bcrypt.compare(password,user.password)
            if(!isMatch) {
                return done(null,false,{message:"password is not correct"})
            }
            return done(null,user)
        } catch (error) {
            console.log(error)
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

module.exports = {
    localPassport
}