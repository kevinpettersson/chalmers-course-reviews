/**
 * Results for login attempts.
 *
 * - INVALID_EMAIL: Provided email has invalid format.
 * - INVALID_PASSWORD: Provided password has invalid format.
 * - NO_SUCH_USER: Credentials were not recognized (do not reveal whether email or password was wrong).
 */
export enum LOGIN_USER_RESULT {
        INVALID_EMAIL, // invalid format from the user
        INVALID_PASSWORD, // invalid format from the user
        NO_SUCH_USER, // credentials not recognized (do not reveal whether email or password was wrong)
        DB_SUCC
} 
/**
 * Results for registration attempts.
 *
 * - INVALID_EMAIL: Provided email has invalid format.
 * - INVALID_PASSWORD: Provided password has invalid format.
 * - INVALID_NAME: Provided name has invalid format.
 * - USER_ALREADY_EXITS: User with the given email already exists.
 */
export enum REGISTER_USER_RESULT {
        INVALID_EMAIL, // invalid format from the user
        INVALID_PASSWORD, // invalid format from the user
        INVALID_NAME, // invalid format from the user
        
        USER_ALREADY_EXITS, // user with the given email already exists
        DB_UNABLE_TO_REGISTER, //could not add the user to the DB
        SUCC //success
} 