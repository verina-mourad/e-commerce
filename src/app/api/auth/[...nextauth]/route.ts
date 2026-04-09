import NextAuth, { NextAuthOptions } from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import { jwtDecode } from "jwt-decode";

export const NextOptions: NextAuthOptions = {
  pages:{signIn:'/login'},
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: {},
        password: {},
      },
      async authorize(credentials) {
        console.log(credentials);
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/auth/signin`,
          {
            method: "POST",
            body: JSON.stringify({
              email: credentials?.email,
              password: credentials?.password,
            }),
            headers: { "Content-Type": "application/json" },
          }
        )
        const data = await res.json()
        console.log(data);
        if (data.message==='success') {
          const decoded:{id:string} = jwtDecode(data.token)
          return{
            id:decoded.id,
            user:data.user,
            token:data.token
          }
        }else{
          throw new Error(data.message)
        }
        
        // return null

        // مهم جداً ترجعي user object
       
      },
    }),
  ],
   callbacks:{
    //encrypt secret and store in cookies
   async jwt({ token, user }) {
  if (user) {
    token.token = user.token
    token.user = user.user
  }

  return token
},
     async session({ session,token }) {
      session.user=token.user
      return session 
    },
  
   }
    
 
}

const handler = NextAuth(NextOptions)

export { handler as GET, handler as POST }