import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { v4 as uuidv4 } from 'uuid';

import Navbar from './components/Navbar.jsx'
import Reservations from './components/Reservations.jsx';
import ConfirmationModal from './components/ConfirmationModal.jsx';
function App() {
  const [reservations, setReservations] = useState([])
  const [isEditing, setIsEditing] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState(null);

  const validationSchema = Yup.object().shape({
    Hotel: Yup.string().required('This Field is required'),
    Arrival: Yup.date().required('This Field is required').max(new Date('9999-12-31'), 'Year cannot be more than 4 digits'),
    Departure: Yup.date().required('This Field is required').min(Yup.ref('Arrival'), 'Departure cannot be before Arrival').max(new Date('9999-12-31'), 'Year cannot be more than 4 digits'),
    Type: Yup.string().required('This Field is required'),
    Guests: Yup.number().required('This Field is required').min(1, 'Atleast 1 Guest Required'),
    Price: Yup.number().required('This Field is required').min(1, 'Price must be greater than 0'),
  })
  const initialValues = isEditing && editingId
    ? reservations.find((r) => r.id === editingId)
    : {
      Hotel: "",
      Arrival: "",
      Departure: "",
      Type: "",
      Guests: "",
      Price: "",
    }

  const formValues = initialValues || {
    Hotel: "",
    Arrival: "",
    Departure: "",
    Type: "",
    Guests: "",
    Price: "",
  }

  const handleEdit = (res) => {
    setIsEditing(true)
    setEditingId(res.id)
  }

const handleDelete = (id) => {
    setDeleteTargetId(id);
    setShowDeleteModal(true);
  }  

  const confirmDelete = () => {
    if (deleteTargetId) {
      const updatedReservations = reservations.filter((res) => res.id !== deleteTargetId)
      setReservations(updatedReservations)

      if (isEditing && editingId === deleteTargetId) {
        setIsEditing(false)
        setEditingId(null)
      }
      toast.error('Deleted Successfully!')
    }
    setShowDeleteModal(false);
    setDeleteTargetId(null);
  }

  return (
    <>
      <Navbar />
      <ToastContainer />
      <div className="container mx-auto my-5 w-[35%] min-h-[80%] inset-shadow-blackk rounded-2xl shadow-xl p-5 bg-white ">
        <div className='flex flex-col items-center justify-center'>
          <h4 className='text-4xl '>Book Your Reservation</h4>
          <Formik
            enableReinitialize={true}
            initialValues={formValues}
            validationSchema={validationSchema}
            onSubmit={(values, { resetForm }) => {
              if (isEditing && editingId) {
                const updated = reservations.map((r) =>
                  r.id === editingId ? { ...values, id: editingId } : r
                )
                setReservations(updated)
                setIsEditing(false)
                setEditingId(null)
                toast.success('Updated!')
              } else {
                setReservations([...reservations, { ...values, id: uuidv4() }]);
                toast.success('Saved!')
              }
              resetForm();
            }}
          >
            {() => (
              <Form className="allinputs my-7">
                {/* Hotel Name */}
                <h2 className="text-[18px] flex items-center justify-center">Hotel Name <span className="text-red-500 ml-1">*</span></h2>
                <Field
                  name="Hotel"
                  type="text"
                  className="input-add w-80 text-center bg-white focus:outline-none rounded-xl p-1"
                />
                <ErrorMessage name="Hotel" component="div" className="text-red-500 text-sm" />

                {/* Arrival */}
                <h2 className="text-[18px] flex items-center justify-center mt-1.5">Arrival Time <span className="text-red-500 ml-1">*</span></h2>
                <Field
                  name="Arrival"
                  type="date"
                  max="9999-12-31"
                  className="input-add w-80 text-center bg-white focus:outline-none border-black rounded-xl p-1"
                />
                <ErrorMessage name="Arrival" component="div" className="text-red-500 text-sm" />

                {/* Departure */}
                <h2 className="text-[18px] flex items-center justify-center mt-1.5">Departure <span className="text-red-500 ml-1">*</span></h2>
                <Field
                  name="Departure"
                  type="date"
                  max="9999-12-31"
                  className="input-add w-80 text-center bg-white focus:outline-none border-black rounded-xl p-1"
                />
                <ErrorMessage name="Departure" component="div" className="text-red-500 text-sm" />

                {/* Type */}
                <h2 className="text-[18px] flex items-center justify-center mt-1.5">Type <span className="text-red-500 ml-1">*</span></h2>
                <Field
                  name="Type"
                  type="text"
                  className="input-add w-80 text-center bg-white focus:outline-none border-black rounded-xl p-1"
                />
                <ErrorMessage name="Type" component="div" className="text-red-500 text-sm" />

                {/* Guests */}
                <h2 className="text-[18px] flex items-center justify-center mt-1.5">Guests <span className="text-red-500 ml-1">*</span></h2>
                <Field
                  name="Guests"
                  type="number"
                  className="input-add w-80 text-center bg-white focus:outline-none border-black rounded-xl p-1"
                />
                <ErrorMessage name="Guests" component="div" className="text-red-500 text-sm" />

                {/* Price */}
                <h2 className="text-[18px] flex items-center justify-center mt-1.5">Price <span className="text-red-500 ml-1">*</span></h2>
                <Field
                  name="Price"
                  type="number"
                  className="input-add w-80 text-center bg-white focus:outline-none border-black rounded-xl p-1"
                />
                <ErrorMessage name="Price" component="div" className="text-red-500 text-sm" />

                <button type="submit" className='bg-blue-950 text-[18px]  mx-auto my-6 flex justify-center items-center p-2 rounded-4xl text-white w-[70%]'>
                  {isEditing ? 'UPDATE' : 'BOOK'}
                </button>
              </Form>
            )}
          </Formik>
        </div>
      </div>
      <Reservations reservation={reservations} onDelete={handleDelete} onEdit={handleEdit} />

      <ConfirmationModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={confirmDelete}
      />
    </>
  )
}

export default App
