module.exports = function (req, res, next) {
  req.flash = (type, message) => {
    req.session.flash = { type, message };
  };

  if (!req.session.user) {
    req.flash("danger", "Please login to access admin panel");
    return res.redirect("/login");
  }

  const isAdmin = req.session.user.roles?.includes("admin");
  if (!isAdmin) {
    req.flash("danger", "Access denied. Admin privileges required.");
    return res.redirect("/");
  }

  res.locals.layout = "super-admin-layout";
  res.locals.title = "Awesome Store Admin Panel";
  res.locals.user = req.session.user;
  res.locals.isAdmin = true;

  if (req.session.flash) {
    res.locals.flash = req.session.flash;
    req.session.flash = null;
  }

  next();
};
