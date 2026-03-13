import { flushPromises, mount } from '@vue/test-utils'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { deleteReview, saveReview } from '@/service/ReviewService'
import Review from '@/components/CoursePage/Review.vue'
import { AuthService } from '@/service/AuthUsers'

beforeEach(() => {
  vi.clearAllMocks()
})

// Mock the service
vi.mock('../service/ReviewService', ()=> ({
        deleteReview: vi.fn(),
        saveReview: vi.fn()
}))

vi.mock('@/service/AuthUsers', () => ({
  AuthService: {
    getInstance: vi.fn().mockReturnValue({
      isAuthenticated: {value: true},
      id: { value: 'user'},
      getToken: vi.fn().mockReturnValue('token')
    })
  }
}))
// Mock the functions
const mockedDeleteReview = vi.mocked(deleteReview)
const mockedSaveReview = vi.mocked(saveReview)

const mockReviews = [
  {userId: 'user', 
  name: 'tester', 
  courseCode: 'DIT123', 
  rating: 5, 
  comment: 'bad'}
]

// Specify the return value for the functions
mockedSaveReview.mockResolvedValue("save")

describe('ReviewTests', () => {

  it('save review', async () => {
    // mount the wrapper with Review
    const wrapper = mount(Review, {
      props: {
        ReviewArray: mockReviews,
        CourseCode: 'DIT123'
      }
    })
    // inputs from a user 
    await wrapper.find('input[type="number"]').setValue(5)
    await wrapper.find('textarea').setValue('bad')
    // save button gets glicked and wait for all promises operations
    await wrapper.find('button.btn-primary').trigger('click')
    await flushPromises()
    // checks that saveReview was called
    expect(mockedSaveReview).toHaveBeenCalledWith(
      expect.objectContaining({
        courseCode: 'DIT123',
        rating: 5,
        comment: 'bad',
      })
    )
    // component emitted the refresh
    expect(wrapper.emitted('refresh')).toBeTruthy()
   })

   it("try to save review without login", async () => {
    // mock autservice for a user logged out
    vi.mocked(AuthService.getInstance).mockReturnValueOnce({
      isAuthenticated: { value: false },
      id: { value: '' },
    } as unknown as AuthService)
     // mount the wrapper with Review
    const wrapper = mount(Review, {
      props: {
        ReviewArray: mockReviews,
        CourseCode: 'DIT123'
      }
    })
    // inputs from a user 
    await wrapper.find('input[type="number"]').setValue(5)
    await wrapper.find('textarea').setValue('bad')
    // save button gets glicked and wait for all promises operations
    await wrapper.find('button.btn-primary').trigger('click')
    await flushPromises()
    // saveReview should not be called, login alert gets shown,
    // refresh not emmited
    expect(mockedSaveReview).not.toHaveBeenCalled()
    expect(wrapper.find('.alert-warning').exists()).toBe(true)
    expect(wrapper.emitted('refresh')).toBeFalsy()
   })

   it("delete review", async () => {
    // mount the wrapper with Review
    const wrapper = mount(Review, {
      props: {
        ReviewArray: mockReviews,
        CourseCode: 'DIT123'
      }
    })
    // delete review and flush
    await wrapper.find('button.btn-danger').trigger('click')
    await flushPromises()
    // check that it deleted the review and emitt refresh

    expect(mockedDeleteReview).toHaveBeenCalledWith(mockReviews[0])
    expect(wrapper.emitted('refresh')).toBeTruthy()
  })

   it("delete review but not login", async () => {
     // mock autservice for a user logged out
    vi.mocked(AuthService.getInstance).mockReturnValueOnce({
      isAuthenticated: { value: false },
      id: { value: '' },
    } as unknown as AuthService)
    // mount the wrapper with Review
    const wrapper = mount(Review, {
      props: {
        ReviewArray: mockReviews,
        CourseCode: 'DIT123'
      }
    })
    // flush

    await flushPromises()
    // checks that the button do not exits for logout user 
    // and have not been called
    expect(wrapper.find('button.btn-danger').exists()).toBe(false)
    expect(mockedDeleteReview).not.toHaveBeenCalled()
  })
  })