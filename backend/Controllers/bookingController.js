import Booking from './../models/Booking.js'
import Tour from './../models/Tour.js'


// create new booking
export const createBooking = async(req,res) => {
   const newBooking = new Booking(req.body)

   try {
      const savedBooking = await newBooking.save()

      res.status(200).json({success:true, message:"Your tour is booked!", data:savedBooking})
   } catch (error) {
      res.status(500).json({success:true, message:"Internal server error!"})
   }
}

// get single booking
export const getBooking = async(req,res) => {
   const id = req.params.id
   
   try {
      const book = await Booking.findById(id)

      res.status(200).json({success:true, message:"Successful!", data:book})
   } catch (error) {
      res.status(404).json({success:true, message:"Not Found!"})
   }
} 


// get all booking
export const getAllBooking = async(req,res) => {
   
   try {
      const books = await Booking.find()

      res.status(200).json({success:true, message:"Successful!", data:books})
   } catch (error) {
      res.status(500).json({success:true, message:"Internal server error!"})
   }
}

// get booking by user id
export const getBookingByUserId = async(req,res) => {
   const userId = req.params.userId
   
   try {
      let books = await Booking.find({userId: userId})

      // For bookings without photo, fetch from tour collection
      books = await Promise.all(books.map(async (booking) => {
         if (!booking.photo && booking.tourId) {
            try {
               const tour = await Tour.findById(booking.tourId)
               if (tour) {
                  booking.photo = tour.photo
               }
            } catch (err) {
               console.log('Could not fetch tour photo')
            }
         }
         return booking
      }))

      res.status(200).json({success:true, message:"Successful!", data:books})
   } catch (error) {
      res.status(500).json({success:true, message:"Internal server error!"})
   }
}