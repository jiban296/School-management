// import React from 'react';
import { Calendar as CalendarIcon, Clock, Users } from 'lucide-react';

const Schedule = () => {
  const schedule = [
    {
      id: 1,
      subject: 'Mathematics',
      teacher: 'Dr. Sarah Wilson',
      time: '09:00 AM - 10:30 AM',
      students: 25,
      room: '101'
    },
    {
      id: 2,
      subject: 'Physics',
      teacher: 'Prof. Michael Brown',
      time: '11:00 AM - 12:30 PM',
      students: 22,
      room: '203'
    },
    {
      id: 3,
      subject: 'English Literature',
      teacher: 'Ms. Emily Davis',
      time: '02:00 PM - 03:30 PM',
      students: 28,
      room: '105'
    }
  ];

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Class Schedule</h1>
        <p className="text-gray-600">Weekly timetable and class arrangements</p>
      </div>

      <div className="grid grid-cols-6 gap-4">
        <div className="col-span-1 bg-white rounded-xl shadow-sm p-4">
          <h2 className="font-semibold text-gray-800 mb-4">Filter</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Grade</label>
              <select className="w-full border rounded-lg p-2">
                <option>All Grades</option>
                <option>Grade 9</option>
                <option>Grade 10</option>
                <option>Grade 11</option>
                <option>Grade 12</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
              <select className="w-full border rounded-lg p-2">
                <option>All Subjects</option>
                <option>Mathematics</option>
                <option>Physics</option>
                <option>English</option>
              </select>
            </div>
          </div>
        </div>

        <div className="col-span-5 bg-white rounded-xl shadow-sm p-4">
          <div className="grid grid-cols-5 gap-4">
            {days.map((day) => (
              <div key={day} className="text-center">
                <h3 className="font-semibold text-gray-800 mb-2">{day}</h3>
                <div className="space-y-4">
                  {schedule.map((class_) => (
                    <div
                      key={class_.id}
                      className="bg-indigo-50 p-3 rounded-lg text-left hover:bg-indigo-100 transition-colors"
                    >
                      <h4 className="font-semibold text-indigo-900">{class_.subject}</h4>
                      <div className="text-sm text-indigo-700 mt-1">
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{class_.time}</span>
                        </div>
                        <div className="flex items-center gap-1 mt-1">
                          <Users className="w-4 h-4" />
                          <span>{class_.students} students</span>
                        </div>
                        <div className="flex items-center gap-1 mt-1">
                          <CalendarIcon className="w-4 h-4" />
                          <span>Room {class_.room}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Schedule;