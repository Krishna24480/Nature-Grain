const Member = require("../models/Member");
const { v4: uuidv4 } = require("uuid");

exports.registerMember = async (req, res) => {
  try {
    const { fullName, age, gender, dob, familyMembers } = req.body;

    // Validation
    if (!fullName || !age || !gender || !dob || !familyMembers) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const passId = "NG-" + uuidv4().slice(0, 8).toUpperCase();

    const member = await Member.create({
      fullName,
      age,
      gender,
      dob,
      familyMembers,
      passId
    });

    res.status(201).json(member);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};