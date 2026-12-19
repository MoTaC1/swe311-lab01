// SPDX-License-Identifier: Apache-2.0

const express = require('express');
const _ = require('lodash');
const mysql = require('mysql2');

const app = express();

app.get('/', (req, res) => {
    res.send('SWE311 Open Source Software Lab 1.1');
    });

    const PORT = 3000;

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
        });