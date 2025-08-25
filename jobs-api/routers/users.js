import express from "express"
import { getUserById, getUserByIdFromCookies, login, logoutUser, register } from "../controllers/users.js"

const router = express.Router()

router.post("/register", register)
router.post("/login", login)
router.get("/me/:id", getUserById)
router.get("/me", getUserByIdFromCookies)
router.get("/logout", logoutUser)


export { router as usersRouter }


