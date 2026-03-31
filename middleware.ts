import {NextResponse} from 'next/server'
import type {NextRequest} from 'next/server'
import {headers} from 'next/headers'

export const middleware = async(request: NextRequest) => {
    
    if (request.nextUrl.pathname.startsWith('/api')) {
        const authHeader = (await headers()).get('Autherization')
       
        if(!authHeader){
            return NextResponse.json(
                {success: false, message: 'Missing authorization header'},
                 {status: 401}
                )
        }
    }
    return NextResponse.next()

}

export const config = {
    matcher: [
        '/api/(.*)',
        '/api/issues/(.*)',
        '/api/issue/(.*)'
    ]
}