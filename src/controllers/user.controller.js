import userService from "../services/user.service.js";

const getAll = async (req, res) => {
  try {
    const users = await userService.getAllUsers();
    return res.status(200).json({
      success: true,
      data: users,
      total: users.length,
    });
  } catch (error) {
    console.error("Erro ao buscar usuários:", error.message);
    return res.status(500).json({
      success: false,
      message: "Erro interno do servidor ao buscar usuários.",
    });
  }
};

export default { getAll };
