/**
 * Results for various course related operations
 *
 * - EXTERNAL_API_ERROR: An error occured when retrieving courses from external API.
 * - COURSE_LOAD_SUCESS: Courses from external API were fetched sucessfully .
 * - COURSE_NOT_FOUND: Provided course could not be found.
 * - REVIEW_NOT_FOUND: Provided review could not be found.
 * - SUCC: Sucessful operation on course related operation.
 */
export enum COURSERESPONSE{
    EXTERNAL_API_ERROR,
    COURSE_NOT_FOUND,
    REVIEW_NOT_FOUND,
    COURSE_LOAD_SUCCESS,
    SUCC
}