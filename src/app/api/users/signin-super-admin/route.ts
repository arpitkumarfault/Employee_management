import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '../../../../databases/database'
import SuperAdmin from '@/models/superAdminModel'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

export async function POST(req: NextRequest) {
  try {
    await dbConnect()
    const reqBody = await req.json()
    const { email, password } = reqBody

    if (!email || !password) {
      return NextResponse.json({ message: 'Please fill all credentials' }, { status: 400 })
    }

    const existingAdmin = await SuperAdmin.findOne({ email })
    if (!existingAdmin) {
      return NextResponse.json(
        { message: 'Incorrect mail or password' },
        { status: 404 }
      )
    }

    const isPasswordCorrect = await bcrypt.compare(password, existingAdmin.password)
    if (!isPasswordCorrect) {
      return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 })
    }

    const jwt_secret = process.env.JWT_SECRET
    if (!jwt_secret) {
      return NextResponse.json(
        { message: 'JWT secret is not available in the environment' },
        { status: 500 }
      )
    }

    const token = jwt.sign(
      { id: existingAdmin._id, email: existingAdmin.email },
      jwt_secret,
      { expiresIn: '24h' }
    )

    const response = NextResponse.json({
      message: 'Login successful',
      success: true,
    })

    response.cookies.set('token', token, {
      httpOnly: true,
      maxAge: 24 * 60 * 60, 
      path: '/',
    })

    return response
  } catch (error) {
    console.error('Login Error:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 })
  }
}
