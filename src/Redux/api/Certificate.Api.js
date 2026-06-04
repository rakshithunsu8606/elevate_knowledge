import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { BASE_URL } from '../../../utility/url'
// import type { Pokemon } from './types'

// Define a service using a base URL and expected endpoints
export const CertificateApi = createApi({
    reducerPath: 'CertificateApi',
    baseQuery: fetchBaseQuery({ baseUrl: BASE_URL }),
    endpoints: (build) => ({
        getAllCertificate: build.query({
            query: () => 'certificate/getAllCertificate',

            providesTags: ['Certificate']
        }),
        addCertificate: build.mutation({
            query: (data) => ({
                url: 'certificate/addCertificate',
                method: 'POST',
                body: data
            }),

            invalidatesTags: ['Certificate']
        }),
        createCertificate: build.mutation({
            query: (data) => ({
                url: 'certificate/generate-certificate',
                method: 'POST',
                body: data
            })
        }),
        
    }),
})

// Export hooks for usage in functional components, which are
// auto-generated based on the defined endpoints
export const { useAddCertificateMutation, useGetAllCertificateQuery, useCreateCertificateMutation } = CertificateApi

