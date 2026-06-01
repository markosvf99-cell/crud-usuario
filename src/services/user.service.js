import userRepository from "../repositories/user.repository.js";

const getAllUsers = async () => {
  const users = await userRepository.findAll();
  return users;
};

export default { getAllUsers };
