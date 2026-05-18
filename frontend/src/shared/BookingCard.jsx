import React from 'react'
import { Card, CardBody } from 'reactstrap'
import './booking-card.css'

const BookingCard = ({ booking }) => {
   const { tourName, fullName, phone, guestSize, bookAt, createdAt, photo } = booking

   return (
      <div className='booking__card'>
         <Card>
            <div className="booking__img">
               <img src={photo} alt="booking-img" />
            </div>
            <CardBody>
               <div className="card__top d-flex align-items-center justify-content-between">
                  <span className="booking__tour d-flex align-items-center gap-1">
                     <i className='ri-map-pin-line'></i> {tourName}
                  </span>
               </div>

               <h5 className='booking__name'>{fullName}</h5>

               <div className="booking__info">
                  <div className="info__item d-flex align-items-center gap-2">
                     <i className='ri-phone-line'></i>
                     <span>{phone}</span>
                  </div>
                  <div className="info__item d-flex align-items-center gap-2">
                     <i className='ri-group-line'></i>
                     <span>{guestSize} {guestSize === 1 ? 'Guest' : 'Guests'}</span>
                  </div>
               </div>

               <div className="card__bottom d-flex align-items-center justify-content-between mt-3">
                  <div className="booking__dates">
                     <div className="date__item">
                        <span className="date__label">Book Date:</span>
                        <span className="date__value">{new Date(bookAt).toLocaleDateString()}</span>
                     </div>
                     <div className="date__item">
                        <span className="date__label">Booked On:</span>
                        <span className="date__value">{new Date(createdAt).toLocaleDateString()}</span>
                     </div>
                  </div>
               </div>
            </CardBody>
         </Card>
      </div>
   )
}

export default BookingCard
