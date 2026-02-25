import React from 'react'

const Reservations = ({ reservation = [], onDelete, onEdit }) => {
  return (
    <div className="yourreservation mx-auto my-5 w-[95%] min-h-[20vh] inset-shadow-blackk rounded-2xl shadow-xl p-5 bg-white">
      <h2 className="text-4xl mb-4 ">Your Reservations</h2>
      {reservation.length === 0 ? (
        <p>NO Reservations Yet</p>
      ) : (
        <div className="">

          <div className="flex w-full items-center text-center text-xl font-semibold text-gray-700 border-b border-gray-400 pb-2">
            <div className="flex-1">Hotel</div>
            <div className="flex-1">Arrival</div>
            <div className="flex-1">Departure</div>
            <div className="flex-1">Type</div>
            <div className="flex-1">Guests</div>
            <div className="flex-1">Price</div>
            <div className="flex-1">Manage</div>
          </div>

          <div className="flex flex-col gap-2 mt-3 w-full">
            {reservation.map((res) => (
              <div key={res.id} className="flex w-full items-center text-center text-[16px] py-2 border-b border-gray-400">
                <div className="flex-1 truncate px-1">{res.Hotel}</div>
                <div className="flex-1">{res.Arrival}</div>
                <div className="flex-1">{res.Departure}</div>
                <div className="flex-1 truncate px-1">{res.Type}</div>
                <div className="flex-1">{res.Guests}</div>
                <div className="flex-1">{res.Price}</div>
                <div className="flex-1 flex gap-2 justify-center">
                  <button onClick={() => onEdit && onEdit(res)} className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600 transition-colors">Edit</button>
                  <button onClick={() => onDelete(res.id)}
                    className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition-colors">Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  )
}

export default Reservations