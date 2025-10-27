const healthCheck = (req, res) => {
    res.status(200).json({ message: 'Server is up and running' });
  };
  
  module.exports = healthCheck;