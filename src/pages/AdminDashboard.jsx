// src/pages/AdminDashboard.jsx
import React, { useState } from 'react';
import { Container, Row, Col, Card, Table, Badge, Button } from 'react-bootstrap';
import { 
  People, 
  GraphUp, 
  CurrencyExchange, 
  PersonBadge,
  CheckCircle,
  XCircle,
  Eye,
  Trash,
  Pencil
} from 'react-bootstrap-icons';
import '../AdminDashboard.css'; // Tutaunda CSS file maalum

function AdminDashboard() {
  return (
    <div className="admin-dashboard">
      <Container fluid>
        <Row>
          {/* Similar sidebar but with admin links */}
          <Col lg={2} className="admin-sidebar">
            <h4>Admin Panel</h4>
            <nav>
              <button className="active">Dashboard</button>
              <button>Users</button>
              <button>Profiles</button>
              <button>Payments</button>
              <button>Reports</button>
              <button>Settings</button>
            </nav>
          </Col>
          
          <Col lg={10} className="admin-main">
            <h2>Admin Dashboard</h2>
            
            {/* Stats Cards */}
            <Row className="g-4 mb-4">
              <Col md={3}>
                <Card className="admin-stat">
                  <Card.Body>
                    <People size={32} />
                    <h3>2,547</h3>
                    <p>Total Users</p>
                  </Card.Body>
                </Card>
              </Col>
              <Col md={3}>
                <Card className="admin-stat">
                  <Card.Body>
                    <PersonBadge size={32} />
                    <h3>1,892</h3>
                    <p>Verified Profiles</p>
                  </Card.Body>
                </Card>
              </Col>
              <Col md={3}>
                <Card className="admin-stat">
                  <Card.Body>
                    <CurrencyExchange size={32} />
                    <h3>Tsh 2.4M</h3>
                    <p>Revenue (Month)</p>
                  </Card.Body>
                </Card>
              </Col>
              <Col md={3}>
                <Card className="admin-stat">
                  <Card.Body>
                    <GraphUp size={32} />
                    <h3>342</h3>
                    <p>New Users (Today)</p>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
            
            {/* Users Table */}
            <Card>
              <Card.Header>
                <h5>Recent Users</h5>
              </Card.Header>
              <Card.Body>
                <Table responsive>
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Location</th>
                      <th>Status</th>
                      <th>Joined</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>1</td>
                      <td>Sarah Johnson</td>
                      <td>sarah@email.com</td>
                      <td>Dar es Salaam</td>
                      <td><Badge bg="success">Active</Badge></td>
                      <td>2024-01-15</td>
                      <td>
                        <Button size="sm" variant="link"><Eye /></Button>
                        <Button size="sm" variant="link"><Pencil /></Button>
                        <Button size="sm" variant="link" className="text-danger"><Trash /></Button>
                      </td>
                    </tr>
                    {/* More rows */}
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default AdminDashboard;