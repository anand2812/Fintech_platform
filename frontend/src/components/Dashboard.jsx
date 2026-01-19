import React, { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';
import api from '../api';

const Dashboard = () => {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchTransactions = async () => {
        try {
            const response = await api.get('/transactions/');
            setTransactions(response.data);
        } catch (error) {
            console.error("Error fetching transactions:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTransactions();
        const interval = setInterval(fetchTransactions, 5000); // Poll every 5s
        return () => clearInterval(interval);
    }, []);

    // Process data for charts
    const statusData = transactions.reduce((acc, curr) => {
        const found = acc.find(item => item.name === curr.status);
        if (found) {
            found.value += 1;
        } else {
            acc.push({ name: curr.status, value: 1 });
        }
        return acc;
    }, []);

    const amountData = transactions.map((t, index) => ({
        name: index,
        amount: t.amount,
        status: t.status
    })).slice(-20); // Last 20 transactions

    return (
        <div className="dashboard-container">
            <header className="dashboard-header">
                <h1>Fintech Transaction Monitor</h1>
                <div className="status-badge">Live System</div>
            </header>

            <div className="stats-grid">
                <div className="stat-card">
                    <h3>Total Transactions</h3>
                    <p className="stat-value">{transactions.length}</p>
                </div>
                <div className="stat-card">
                    <h3>Fraud Detected</h3>
                    <p className="stat-value fraud">
                        {transactions.filter(t => t.status === 'fraud').length}
                    </p>
                </div>
                <div className="stat-card">
                    <h3>Volume (USD)</h3>
                    <p className="stat-value">
                        ${transactions.reduce((acc, t) => acc + t.amount, 0).toLocaleString()}
                    </p>
                </div>
            </div>

            <div className="charts-grid">
                <div className="chart-card">
                    <h3>Transaction Volume (Last 20)</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={amountData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                            <XAxis dataKey="name" stroke="#888" />
                            <YAxis stroke="#888" />
                            <Tooltip contentStyle={{ backgroundColor: '#333', border: 'none' }} />
                            <Legend />
                            <Line type="monotone" dataKey="amount" stroke="#00d2ff" strokeWidth={2} dot={false} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                <div className="chart-card">
                    <h3>Transaction Status</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={statusData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                            <XAxis dataKey="name" stroke="#888" />
                            <YAxis stroke="#888" />
                            <Tooltip contentStyle={{ backgroundColor: '#333', border: 'none' }} />
                            <Legend />
                            <Bar dataKey="value" fill="#82ca9d" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="transactions-list">
                <h3>Recent Transactions</h3>
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Merchant</th>
                            <th>Amount</th>
                            <th>Status</th>
                            <th>Time</th>
                        </tr>
                    </thead>
                    <tbody>
                        {transactions.slice(-10).reverse().map(t => (
                            <tr key={t.id} className={`status-${t.status}`}>
                                <td>#{t.id}</td>
                                <td>{t.merchant}</td>
                                <td>${t.amount.toFixed(2)}</td>
                                <td>
                                    <span className={`badge ${t.status}`}>{t.status}</span>
                                </td>
                                <td>{new Date(t.timestamp).toLocaleTimeString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Dashboard;
