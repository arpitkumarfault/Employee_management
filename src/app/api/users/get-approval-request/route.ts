import ApprovalRequest from '@/models/ApprovalRequestModel'
import { NextResponse } from 'next/server'
import dbConnect from '@/databases/database'

export async function GET() {
  await dbConnect()

  try {
    const requests = await ApprovalRequest.find()
      .populate('superAdmin')
      .sort({ createdAt: -1 })
      .lean({ virtuals: true, getters: true })

    return NextResponse.json({ requests }, { status: 200 })
  } catch (error) {
    console.error('Fetch requests error:', error)
    return NextResponse.json({ message: 'Server error' }, { status: 500 })
  }
}
