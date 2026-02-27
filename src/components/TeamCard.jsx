const TeamCard = ({ person }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-5 w-full max-w-sm hover:shadow-xl transition duration-300">
      {/* Image */}
      <div className="flex justify-center">
        <img
          src={person.image}
          alt={person.name}
          className="w-28 h-28 rounded-full object-cover border-4 border-sky-400"
        />
      </div>

      {/* Info */}
      <div className="text-center mt-4">
        <h2 className="text-xl font-bold text-gray-800">{person.name}</h2>
        <p className="text-sky-600 font-medium">{person.designation}</p>
        <p className="text-sm text-gray-500 mt-1">
          Experience: {person.experience}
        </p>
      </div>

      {/* Skills */}
      <div className="flex flex-wrap justify-center gap-2 mt-4">
        {person.skills.map((skill, index) => (
          <span
            key={index}
            className="bg-sky-100 text-sky-700 text-xs font-medium px-3 py-1 rounded-full"
          >
            {skill}
          </span>
        ))}
      </div>

      {/* Button */}
      <div className="mt-5 text-center">
        <button className="bg-sky-500 hover:bg-sky-600 text-white px-5 py-2 rounded-lg text-sm font-semibold transition">
          View Profile
        </button>
      </div>
    </div>
  );
};

export default TeamCard;