const router = require("express").Router();
const nodemailer = require('nodemailer')
const validator = require('validator');
const { route } = require("./user.route");

const username = process.env.MAIL_USERNAME || "petmalu.marjon@gmail.com"
const password = process.env.MAIL_PASSWORD || "wrsjuvmpzcurgyri"

const User = require("../db/models/user.model")

// const verCode = Math.floor(1000 + Math.random() * 9000)
let code = ''
let currentemail = ''
const setCode = (_code) => {
    code = _code
}
const getCode = () => {
    return code
}

const setEmail = (email) => {
    currentemail = email
}
const getEmail = () => {
    return currentemail
}

router.route('/').post(async (req, res) => {

    const {reciever, sender} = req.body
    const emailRegExp =  /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,4}$/

    if(emailRegExp.test(reciever)){
        await User.findOne({
            where: {
                email: reciever
            }
        }).then((user) => {

            if(user){
                console.log("user: ",user.email);

                let transporter =  nodemailer.createTransport({
                    service: 'gmail',
                    auth : {
                        user: username,
                        pass: password
                    }
                })

                const verCode = Math.floor(1000 + Math.random() * 9000)
                setCode(verCode)
                setEmail(user.email);


                let mailDetails = {
                    to: user.email,
                    subject: 'Verification Code',
                    html: `Hello ${user.email}, Your verification code for HRIS is: <h1>${verCode}</h1>`,
                    // text: `Your verification code is: ${verCode}`
                }


                transporter.sendMail(mailDetails, (e, i) => {
                    if(e) {
                        console.error(e)
                        res.status(400).send('Mail send error')
                    }
                    else {

                        res.status(200).json({
                            message: `Mail sent successfully.`,
                            Info: i.messageId,
                            verificationCode : verCode
                        });
                    }
                });
            }
            else
            {
                return res.status(404).send("Please enter an existing email address");
            }


        }).catch((e) => {
            console.error(e);
        })
    }
    else
    {
        return res.status(404).send("Please enter a valid email address");
    }




})

router.route('/veriCode').get(async (req, res) => {
    const code = getCode()
    const email = getEmail()
    if(code) {
        res.status(200).json({verificationCode:code, email:email})
    }else{
        res.status(400).send('No verification code found...')
    }
});

router.route('/checkEmail').get(async (req, res) => {
    const email = req.query.email;

    if(validator.isEmail(email)){
        return res.json({
            email: email,
            valid: true
        });
    }else{
        return res.json({
            email: email,
            valid: false
        })
    }
});


module.exports = router
