import { NextRequest, NextResponse } from 'next/server'
import dbconnect from '../../../../databases/database'
import SuperAdmin from '@/models/superAdminModel'
import bcrypt from 'bcryptjs'

export const POST = async (req: NextRequest) => {
  try {
    await dbconnect()
    const reqBody = await req.json()
    const { name, email, companyName, password, reason } = reqBody

    if (!name || !email || !password || !reason || !companyName) {
      return NextResponse.json({ error: 'Please fill all the required fields.' }, { status: 400 })
    }

    const existingAdmin = await SuperAdmin.findOne({ email })
    if (existingAdmin) {
      return NextResponse.json({ error: 'Super Admin with this email already exists.' }, { status: 409 })
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const newSuperAdmin = await SuperAdmin.create({
      name,
      email,
      password: hashedPassword,
      reason,
      companyName,
    })

    return NextResponse.json(
      { message: 'Super Admin registered successfully!', superAdmin: newSuperAdmin },
      { status: 201 },
    )
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error', details: error }, { status: 500 })
  }
}
