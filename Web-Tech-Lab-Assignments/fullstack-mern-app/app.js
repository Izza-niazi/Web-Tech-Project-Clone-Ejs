const createError = require("http-errors");
const express = require("express");
const path = require("path");
const cookieParser = require("cookie-parser");
const logger = require("morgan");
const expressLayouts = require("express-ejs-layouts");
const session = require("express-session");
const bodyParser = require("body-parser");
const config = require("config");

const app = express();

const indexRouter = require("./routes/index");
const protectedRouter = require("./routes/protected");
const sessionAuth = require("./middlewares/sessionAuth");
const superAdminMiddleware = require("./middlewares/super-admin");
const checkSessionAuth = require("./middlewares/checkSessionAuth");
const apiauth = require("./middlewares/apiauth");

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use(
  session({
    secret: config.get("sessionSecret"),
    cookie: { maxAge: 600000 },
    resave: true,
    saveUninitialized: true,
  })
);

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(expressLayouts);
app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));

app.use(
  "/super-admin",
  superAdminMiddleware,
  require("./routes/super-admin/dashbosrd")
);
app.use(
  "/super-admin",
  superAdminMiddleware,
  require("./routes/super-admin/products")
);

app.use("/api/categories", require("./routes/api/catagories"));
app.use("/api/products", apiauth, require("./routes/api/products"));
app.use("/api/auth", require("./routes/api/auth"));
app.use("/api/users", require("./routes/api/users"));

app.use("/", sessionAuth, indexRouter);
app.use("/my-account", sessionAuth, checkSessionAuth, protectedRouter);
app.use("/", sessionAuth, require("./routes/shop"));

app.use((req, res, next) => {
  next(createError(404));
});

app.use((err, req, res, next) => {
  res.locals.message = err.message;
  res.locals.error = req.app.get("env") === "development" ? err : {};
  res.locals.user = req.session?.user || null;
  res.locals.isAdmin = req.session?.user?.roles?.includes("admin") || false;

  res.status(err.status || 500);
  res.render("error");
});

module.exports = app;
