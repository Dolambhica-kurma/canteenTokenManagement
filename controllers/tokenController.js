const Token = require('../models/Token');

// @desc    Get all tokens
// @route   GET /api/tokens
exports.getTokens = async (req, res) => {
    try {
        const tokens = await Token.find().sort({ createdAt: -1 });
        res.status(200).json(tokens);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a new token
// @route   POST /api/tokens
exports.createToken = async (req, res) => {
    const { itemName, price } = req.body;
    try {
        const newToken = await Token.create({ itemName, price });
        res.status(201).json(newToken);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Update token status (e.g., Pending -> Served)
// @route   PUT /api/tokens/:id
exports.updateToken = async (req, res) => {
    try {
        const token = await Token.findByIdAndUpdate(
            req.params.id,
            req.body, // { status: 'Served' }
            { new: true, runValidators: true }
        );
        if (!token) {
            return res.status(404).json({ message: 'Token not found' });
        }
        res.status(200).json(token);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Delete a token
// @route   DELETE /api/tokens/:id
exports.deleteToken = async (req, res) => {
    try {
        const token = await Token.findByIdAndDelete(req.params.id);
        if (!token) {
            return res.status(404).json({ message: 'Token not found' });
        }
        res.status(200).json({ message: 'Token deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};