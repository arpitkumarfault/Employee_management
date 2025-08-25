import dbConnect from '@/databases/database'
import { getDataFromToken } from '@/helpers/getDataFromToken'
import User from '@/models/userModel'
import { NextRequest, NextResponse } from 'next/server'

dbConnect()

export async function GET(req: NextRequest) {
  const userId = await getDataFromToken(req)
  const user = User.findOne({ _id: userId })

  try {
    if (!user) {
      return NextResponse.json({
        message: 'user not found',
        status: false,
      })
    }

      return NextResponse.json({
        message: 'user found',
        data: user,
      })
    
  } catch (error: unknown) {
    if (error instanceof Error) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    } else {
      return NextResponse.json({ error: 'Unknown error occurred' }, { status: 500 })
    }
  }
}


