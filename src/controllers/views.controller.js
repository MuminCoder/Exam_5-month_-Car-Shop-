export default {
    REGISTER_PAGE: async function (req, res) {
        return res.render("register")
    },
    LOGIN_PAGE: async function (req, res) {
        return res.render("login")
    },
    HOME_PAGE: async function (req, res) {
        return res.render("index")
    },
    FORGOT_PASSWORD_PAGE: async function(req, res) {
        return res.render("forgotPassword");
    },
    CHANGE_PASSWORD_PAGE: async function(req, res) {
        return res.render("changePassword");
    }
}