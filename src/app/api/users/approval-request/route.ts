import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/databases/database'
import ApprovalRequest from '@/models/ApprovalRequestModel'
import SuperAdmin from '@/models/superAdminModel'

export async function POST(req: NextRequest) {
  await dbConnect()

  const { username, email, role, department, company, superadminname } = await req.json()

  if (!username || !email || !role || !department || !company || !superadminname) {
    return NextResponse.json({ message: 'Missing required fields' }, { status: 400 })
  }

  try {
    const superAdmin = await SuperAdmin.findOne({ name: superadminname })
    if (!superAdmin) {
      return NextResponse.json({ message: 'Super Admin not found' }, { status: 404 })
    }

    const request = await ApprovalRequest.create({
      username,
      email,
      role,
      department,
      company,
      superadminname,
      superAdmin: superAdmin._id,
    })

    superAdmin.ApprovalRequests.push(request._id)
    await superAdmin.save()

    return NextResponse.json({ message: 'Request submitted', request }, { status: 201 })
  } catch (error) {
    console.error('Approval request error:', error)
    return NextResponse.json({ message: 'Server error' }, { status: 500 })
  }
}


