/**
 * App Auth Token
 */

// Set & get auth token

class AuthToken {
    static token = null
    static set (token) {
      this.token = token
    }
  
    static get () {
      return this.token
    }
  }
  export { AuthToken }
  