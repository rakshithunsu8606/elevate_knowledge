import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { BASE_URL } from '../../../utility/url'
// import type { Pokemon } from './types'

// Define a service using a base URL and expected endpoints
export const ReviewApi = createApi({
    reducerPath: 'ReviewApi',
    baseQuery: fetchBaseQuery({ baseUrl: BASE_URL }),
    endpoints: (build) => ({
        getAllReview: build.query({
            query: () => 'review/getAllReview',

            providesTags: ['Review']
        }),
        addReview: build.mutation({
            query: (data) => ({
                url: 'review/addReview',
                method: 'POST',
                body: data
            }),

            invalidatesTags: ['Review']
        }),
        deleteReview: build.mutation({
            query: (data) => ({
                url: 'review/deleteReview',
                method: 'DELETE',
                body: data
            }),

            invalidatesTags: ['Review']
        }),
        updateReview: build.mutation({
            query: (data) => ({
                url: 'review/updateReview',
                method: 'PUT',
                body: data
            }),

            invalidatesTags: ['Review']
        }),
    }),
})

// Export hooks for usage in functional components, which are
// auto-generated based on the defined endpoints
export const { useAddReviewMutation, useGetAllReviewQuery, useDeleteReviewMutation, useUpdateReviewMutation } = ReviewApi

