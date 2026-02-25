import React from 'react';

const ReservationTable = ({ reservations }) => {
    return (
        <div style={styles.tableContainer}>
            <table style={styles.table}>
                <thead>
                    <tr>
                        <th style={styles.th}>Hotel</th>
                        <th style={styles.th}>Arrival</th>
                        <th style={styles.th}>Departure</th>
                        <th style={styles.th}>Type</th>
                        <th style={styles.th}>Guests</th>
                        <th style={styles.th}>Price</th>
                        <th style={styles.th}>Manage</th>
                    </tr>
                </thead>
                <tbody>
                    {reservations.map((res, index) => (
                        <tr key={index} style={styles.tr}>
                            <td style={styles.td}>{res.hotel}</td>
                            <td style={styles.td}>{res.arrival}</td>
                            <td style={styles.td}>{res.departure}</td>
                            <td style={styles.td}>{res.type}</td>
                            <td style={styles.td}>{res.guests}</td>
                            <td style={styles.td}>{res.price}</td>
                            <td style={styles.td}>
                                <button style={styles.editButton}>Edit</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

const styles = {
    tableContainer: {
        backgroundColor: 'var(--surface-color)',
        borderRadius: 'var(--radius)',
        boxShadow: 'var(--shadow)',
        overflow: 'hidden',
        marginTop: '20px',
    },
    table: {
        width: '100%',
        borderCollapse: 'collapse',
        textAlign: 'left',
    },
    th: {
        padding: '20px',
        borderBottom: '1px solid var(--border-color)',
        color: '#333',
        fontWeight: '600',
        fontSize: '14px',
    },
    tr: {
        borderBottom: '1px solid var(--border-color)',
    },
    td: {
        padding: '20px',
        color: '#333',
        fontSize: '14px',
    },
    editButton: {
        backgroundColor: 'var(--success-color)',
        color: '#fff',
        padding: '8px 16px',
        borderRadius: '4px',
        fontSize: '12px',
        fontWeight: '600',
        textTransform: 'uppercase',
    },
};

export default ReservationTable;
