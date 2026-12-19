const jwt = require('jsonwebtoken');
const User = require('../models/user');

const auth = async (req, res, next) => {
  try {
    const authorization = req.header('Authorization');
    if (!authorization) {
      return res.status(401).send({ error: 'Please authenticate' });
    }

    const token = authorization.replace(/^Bearer\s+/i, '').trim();
    if (!token) {
      return res.status(401).send({ error: 'Please authenticate' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findOne({ _id: decoded._id, tokens: token });

    if (!user) {
      return res.status(401).send({ error: 'Please authenticate' });
    }

    req.user = user;
    req.token = token;
    next();
  } catch (error) {
    res.status(401).send({ error: 'Please authenticate' });
  }
};

module.exports = auth;
