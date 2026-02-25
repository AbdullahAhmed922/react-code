import React from 'react';
import Header from './components/Header';
import ReservationTable from './components/ReservationTable';

function App() {
  const reservations = [
    { hotel: 'Marriott', arrival: '2019-08-28', departure: '2019-08-29', type: 'Luxury Suite', guests: 7, price: '$980.00' },
    { hotel: 'Marriott', arrival: '2019-08-28', departure: '2019-08-29', type: 'Luxury Suite', guests: 8, price: '$980.00' },
    { hotel: 'Aria', arrival: '2020-05-06', departure: '2020-05-07', type: 'Suite', guests: 3, price: '$350.00' },
    { hotel: 'Marriott', arrival: '2020-05-10', departure: '2020-05-12', type: 'Double', guests: 1, price: '$200.00' },
    { hotel: 'Aria', arrival: '2020-05-12', departure: '2020-05-15', type: 'Economy', guests: 2, price: '$87.99' },
    { hotel: 'Marriott', arrival: '2020-05-18', departure: '2020-05-29', type: 'Luxury Suite', guests: 10, price: '$980.00' },
    { hotel: 'Marriott', arrival: '2020-05-20', departure: '2020-05-24', type: 'Double', guests: 2, price: '$200.00' },
    { hotel: 'Marriott', arrival: '2021-08-28', departure: '2021-08-30', type: 'Double', guests: 9, price: '$200.00' },
  ];

  return (
    <>
      <Header />
      <main className="container" style={{ marginTop: '40px', paddingBottom: '40px' }}>
        <h2 style={{ fontSize: '28px', fontWeight: 500, marginBottom: '30px' }}>Your Reservations</h2>
        <ReservationTable reservations={reservations} />
      </main>
    </>
  );
}

export default App;
