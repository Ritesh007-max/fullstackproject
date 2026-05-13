export function getApiHealth(_req, res) {
  res.status(200).json({
    message: "API is running"
  });
}

