import { db } from '@/db'
import { eq } from 'drizzle-orm'
import { cache } from 'react'
import { users, issues } from '@/db/schema'
import {getSession} from './auth'
import { mockDelay } from './utils'
import {unstable_cacheTag as cacheTag} from 'next/cache'

//Get user by email
export const getUserByEmail = cache(async (email: string) => {
  try {
    const result = await db.select().from(users).where(eq(users.email, email))
    return result[0] || null
  } catch (error) {
    console.error('Error getting user by email:', error)
    return null
  }
})
 export const getCurrentUser = cache(async ()=> {
  console.log('Getting current user')
  await mockDelay(1000)
  const session = await getSession()
  if (!session) {
    return null
  }
  try{
    const result = await db 
    .select()
    .from(users)
    .where(eq(users.id, session.userId))
    return result[0] || null
  } catch (e) {
    console.error('Error getting user by email:', e)
    return null
  }
 })

  export async function getIssues() { 
    
  try {

    await mockDelay(1000)
    const result = await db.query.issues.findMany({
      with: {
        user: true,
      },
      orderBy: (issues, { desc }) => [desc(issues.createdAt)],
    })
    return result
  } catch (error) {
    console.error('Error fetching issues:', error)
    throw new Error('Failed to fetch issues')
  }
}

export const getIssue = async (id: number) => {
  try {
    await mockDelay(700)
    const issue = await db.query.issues.findFirst({
      where: eq(issues.id, id),
       with: {
        user: true,
      }
     
    })
    return issue
  } catch (error) {
    console.error('Error fetching issue:', error)
    throw new Error('Failed to fetch issue')
  }
}

