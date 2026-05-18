import React, { useState, useEffect, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { Container, Row, Col } from 'reactstrap'
import CommonSection from '../shared/CommonSection'
import BookingCard from '../shared/BookingCard'
import { AuthContext } from '../context/AuthContext'
import { BASE_URL } from '../utils/config'
import '../styles/my-bookings.css'

const MyBookings = () => {
   const navigate = useNavigate()
   const { user } = useContext(AuthContext)
   const [bookings, setBookings] = useState([])
   const [loading, setLoading] = useState(true)
   const [error, setError] = useState(null)

   useEffect(() => {
      if (!user) {
         navigate('/login')
         return
      }

      const fetchBookings = async () => {
         try {
            const res = await fetch(`${BASE_URL}/booking/user/${user._id}`, {
               method: 'GET',
               credentials: 'include'
            })

            if (!res.ok) {
               throw new Error('Failed to fetch bookings')
            }

            const data = await res.json()
            setBookings(data.data || [])
         } catch (err) {
            setError(err.message)
            console.log(err)
         } finally {
            setLoading(false)
         }
      }

      fetchBookings()
   }, [user, navigate])

   return (
      <>
         <CommonSection title="My Bookings" />
         <section>
            <Container>
               <Row>
                  {loading ? (
                     <Col lg="12" className="text-center mt-5">
                        <h5>Loading your bookings...</h5>
                     </Col>
                  ) : error ? (
                     <Col lg="12" className="text-center mt-5">
                        <h5 style={{color: 'red'}}>Error: {error}</h5>
                     </Col>
                  ) : bookings.length === 0 ? (
                     <Col lg="12" className="text-center mt-5">
                        <h5>You haven't booked any tours yet!</h5>
                     </Col>
                  ) : (
                     bookings.map((booking) => (
                        <Col lg="4" md="6" sm="12" key={booking._id} className="mb-4">
                           <BookingCard booking={booking} />
                        </Col>
                     ))
                  )}
               </Row>
            </Container>
         </section>
      </>
   )
}

export default MyBookings
