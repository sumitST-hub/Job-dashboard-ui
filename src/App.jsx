import React from "react";
import Card from "./components/cards";

const App = () => {
  const jobs = [
    {
      brandLogo:
        "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
      company: "Google",
      posted: "5 days ago",
      post: "Frontend Developer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$45/hr",
      location: "Mumbai, India",
    },
    {
      brandLogo:
        "https://brandemia.org/contenido/subidas/2022/11/tipografia-y-paleta-de-color.png",
      company: "Amazon",
      posted: "2 weeks ago",
      post: "SDE Intern",
      tag1: "Internship",
      tag2: "Entry Level",
      pay: "$25/hr",
      location: "Bangalore, India",
    },
    {
      brandLogo:
        "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
      company: "Microsoft",
      posted: "1 week ago",
      post: "Backend Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$50/hr",
      location: "Hyderabad, India",
    },
    {
      brandLogo:
        "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg",
      company: "IBM",
      posted: "10 days ago",
      post: "Cloud Engineer",
      tag1: "Part Time",
      tag2: "Junior Level",
      pay: "$35/hr",
      location: "Pune, India",
    },
    {
      brandLogo:
        "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg",
      company: "Netflix",
      posted: "3 days ago",
      post: "React Developer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$70/hr",
      location: "Remote",
    },
    {
      brandLogo: "https://pngimg.com/uploads/meta/meta_PNG12.png",
      company: "Meta",
      posted: "4 weeks ago",
      post: "UI Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$60/hr",
      location: "Gurgaon, India",
    },
    {
      brandLogo:
        "https://storage.googleapis.com/webdesignledger.pub.network/WDL/maxresdefault.jpg",
      company: "Apple",
      posted: "6 days ago",
      post: "iOS Developer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$80/hr",
      location: "Bangalore, India",
    },
    {
      brandLogo:
        "https://i.pinimg.com/originals/b2/f8/28/b2f828513f21444829a619ce563d4d4e.png",
      company: "LinkedIn",
      posted: "8 days ago",
      post: "Software Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$48/hr",
      location: "Noida, India",
    },
    {
      brandLogo:
        "https://upload.wikimedia.org/wikipedia/commons/e/e8/Tesla_logo.png",
      company: "Tesla",
      posted: "2 days ago",
      post: "AI/ML Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$90/hr",
      location: "Remote",
    },
    {
      brandLogo:
        "https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg",
      company: "Spotify",
      posted: "10 weeks ago",
      post: "Data Analyst",
      tag1: "Part Time",
      tag2: "Mid Level",
      pay: "$40/hr",
      location: "Mumbai, India",
    },
  ];

  return (
    <div className="gparent">
      <div className="parent ">
        {jobs.map(function (elem, idx) {
          return (
            <div key={idx}>
              <Card
                company={elem.company}
                post={elem.post}
                tag1={elem.tag1}
                tag2={elem.tag2}
                pay={elem.pay}
                posted={elem.posted}
                loc={elem.location}
                logo={elem.brandLogo}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default App;
