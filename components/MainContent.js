import React from 'react';
import { FaUserCircle } from 'react-icons/fa';

const MainContent = () => {
    return (
        <main>
            <div className="head-title">
                <div className="left">
                    <h1>Dashboard</h1>
                    <ul className="breadcrumb">
                        <li><a href="#">Dashboard</a></li>
                        <li><i className="bx bx-chevron-right"></i></li>
                        <li><a className="active" href="#">Home</a></li>
                    </ul>
                </div>
                <a href="#" className="btn-download">
                    <i className="bx bxs-cloud-download"></i>
                    <span className="text">Download Report</span>
                </a>
            </div>

            <ul className="box-info">
                <li>
                    <i className="bx bxs-cart"></i>
                    <span className="text">
                        <h3>25</h3>
                        <p>New Orders</p>
                    </span>
                </li>
                <li>
                    <i className="bx bxs-user-check"></i>
                    <span className="text">
                        <h3>300</h3>
                        <p>Customers</p>
                    </span>
                </li>
                <li>
                    <i className="bx bxs-dollar"></i>
                    <span className="text">
                        <h3>$53,000</h3>
                        <p>Total Revenue</p>
                    </span>
                </li>
            </ul>

            <div className="table-data">
                <div className="order">
                    <div className="head">
                        <h3>Recent Orders</h3>
                        <i className="bx bx-search"></i>
                        <i className="bx bx-filter"></i>
                    </div>
                    <table>
                        <thead>
                            <tr>
                                <th>Customer</th>
                                <th>Date</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>
                                    <FaUserCircle className="user-avatar" />
                                    <p>Sample Customer 01</p>
                                </td>
                                <td>2026-02-21</td>
                                <td>
                                    <span className="status completed">
                                        Completed
                                    </span>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <FaUserCircle className="user-avatar" />
                                    <p>Sample Customer 02</p>
                                </td>
                                <td>2026-02-10</td>
                                <td>
                                    <span className="status pending">
                                        Pending
                                    </span>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <FaUserCircle className="user-avatar" />
                                    <p>Sample Customer 03</p>
                                </td>
                                <td>2026-01-05</td>
                                <td>
                                    <span className="status process">
                                        Processing
                                    </span>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <FaUserCircle className="user-avatar" />
                                    <p>Sample Customer 04</p>
                                </td>
                                <td>2025-12-28</td>
                                <td>
                                    <span className="status pending">
                                        Pending
                                    </span>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div className="most-sold">
                    <div className="head">
                        <h3>Most Sold Products</h3>
                        <i className="bx bx-plus"></i>
                        <i className="bx bx-filter"></i>
                    </div>
                    <ul className="product-list">
                        <li>
                            <div className="product-info">
                                <h4>Cargo Pant </h4>
                                <p>Total Sales: 100</p>
                            </div>
                            <i className="bx bx-dots-vertical-rounded"></i>
                        </li>
                        <li>
                            <div className="product-info">
                                <h4>Bagpack</h4>
                                <p>Total Sales: 95</p>
                            </div>
                            <i className="bx bx-dots-vertical-rounded"></i>
                        </li>
                        <li>
                            <div className="product-info">
                                <h4>Hoodie</h4>
                                <p>Total Sales: 85</p>
                            </div>
                            <i className="bx bx-dots-vertical-rounded"></i>
                        </li>
                        <li>
                            <div className="product-info">
                                <h4>Black Tshirt 4</h4>
                                <p>Total Sales: 75</p>
                            </div>
                            <i className="bx bx-dots-vertical-rounded"></i>
                        </li>
                        <li>
                            <div className="product-info">
                                <h4>Adidas shoes</h4>
                                <p>Total Sales: 70</p>
                            </div>
                            <i className="bx bx-dots-vertical-rounded"></i>
                        </li>
                    </ul>
                </div>
            </div>
        </main>
    );
};

export default MainContent;
