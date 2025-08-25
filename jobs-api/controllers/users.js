import bcrypt from "bcrypt";
import { User } from "../models/users.js";
const MILILSECONDS_IN_A_DAY = 1000 * 60 * 60 * 24
export async function register(req, res) {
  try {
    const { email, password, username } = req.body

    const userExists = await User.findOne({ email })

    if (userExists) {
      return res.status(400).json({ message: "User already exists" })
    }

    const salt = bcrypt.genSaltSync(10)
    const hash = bcrypt.hashSync(password, salt);

    const newUser = new User({
      email,
      password: hash,
      username,
    })
    newUser.save()

    res.json({
      message: "User created successfully",
      user: newUser
    })

  } catch (error) {
    console.log(error)
    res.json({ message: "error in register controller" })
  }
}

export async function login(req, res) {
  try {
    const { email, password } = req.body

    const userExists = await User.findOne({ email })

    if (!userExists) {
      await new Promise(resolve => setTimeout(resolve, 50));
      return res.status(400).json({
        message: "Password or email doesn't exists"
      })

    } // 200ms

    // test password
    const passwordMatch = await bcrypt.compare(password, userExists.password)

    if (!passwordMatch) {
      return res.status(400).json({
        message: "Password or email doesn't exists"
      })
    } //
    let options = {
      maxAge: MILILSECONDS_IN_A_DAY * 14, // would expire after 15 minutes
      httpOnly: true, // The cookie only accessible by the web server CSRF

    }
    res.cookie('user', userExists.id, options)
    res.json({
      user: userExists
    })
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: "error in login controller" })

  }

}

export async function getUserById(req, res) {
  try {
    const user = await User.findById(req.params.id)
    res.json(user)
  } catch (error) {
    console.log(error)
    res.json({ message: "error in getUserById controller" })
  }
}

export async function getUserByIdFromCookies(req, res) {
  try {
    const user = await User.findById(req.cookies.user)
    res.json(user)
  } catch (error) {
    console.log(error)
    res.json({ message: "error in getUserById controller" })
  }
}
export async function logoutUser(req, res) {
  try {
    res.clearCookie('user')
    res.json({ message: "Logged out" })
  } catch (error) {
    console.log(error)
    res.json({ message: "error in logout controller" })
  }
}