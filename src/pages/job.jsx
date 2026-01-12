import { useEffect } from "react";
import { BarLoader } from "react-spinners";
import MDEditor from "@uiw/react-md-editor";
import { useParams } from "react-router-dom";
import { useUser } from "@clerk/clerk-react";
import { Briefcase, DoorClosed, DoorOpen, MapPinIcon } from "lucide-react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ApplyJobDrawer } from "@/components/apply-job";
import ApplicationCard from "@/components/application-card";

import useFetch from "@/hooks/use-fetch";
import { getSingleJob, updateHiringStatus } from "@/api/apiJobs";

const JobPage = () => {
  const { id } = useParams();

  const { isLoaded, user } = useUser();

  const {
    loading: loadingJob,
    data: job,
    fn: fnJob,
  } = useFetch(getSingleJob, {
    job_id: id,
  });

  useEffect(() => {
    if (isLoaded) fnJob();
  }, [isLoaded]);

  const { loading: loadingHiringStatus, fn: fnHiringStatus } = useFetch(
    updateHiringStatus,
    {
      job_id: id,
    }
  );

  const handleStatusChange = (value) => {
    const isOpen = value === "open";
    fnHiringStatus(isOpen).then(() => fnJob());
  };

  if (!isLoaded || loadingJob) {
    return <BarLoader className="mb-4" width={"100%"} color="#36d7b7" />;
  }

  return (
    <div className="flex flex-col gap-8 mt-5 p-4 md:p-8 bg-gradient-to-br from-white to-gray-50 rounded-xl shadow-xl mx-auto max-w-4xl animate-fade-in">
      <div className="flex flex-col-reverse gap-6 md:flex-row justify-between items-center p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
        <h1 className="gradient-title font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight py-2 leading-tight animate-pulse" style={{ background: "linear-gradient(90deg, #ff6b6b, #4ecdc4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          {job?.title}
        </h1>
        <img src={job?.company?.logo_url || "/logo.png"} className="h-12 md:h-16 lg:h-20 rounded-full border-2 border-pink-200 shadow-md hover:scale-105 transition-transform" alt={job?.title || "Company Logo"} />
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 p-4 bg-gray-100 rounded-lg shadow-md">
        <div className="flex items-center gap-2 text-gray-700">
          <MapPinIcon className="text-blue-500" /> {job?.location}
        </div>
        <div className="flex items-center gap-2 text-gray-700">
          <Briefcase className="text-green-500" /> {job?.applications?.length} Applicants
        </div>
        <div className="flex items-center gap-2 text-gray-700">
          {job?.isOpen ? (
            <><DoorOpen className="text-green-500" /> Open</>
          ) : (
            <><DoorClosed className="text-red-500" /> Closed</>
          )}
        </div>
      </div>

      {job?.recruiter_id === user?.id && (
        <Select onValueChange={handleStatusChange} className="w-full max-w-xs">
          <SelectTrigger
            className={`w-full rounded-full ${job?.isOpen ? "bg-green-500 hover:bg-green-600" : "bg-red-500 hover:bg-red-600"} text-white font-semibold shadow-md hover:shadow-lg transition-all`}
          >
            <SelectValue
              placeholder={
                "Hiring Status " + (job?.isOpen ? "( Open )" : "( Closed )")
              }
            />
          </SelectTrigger>
          <SelectContent className="bg-white rounded-xl shadow-lg">
            <SelectItem value="open" className="hover:bg-green-100">Open</SelectItem>
            <SelectItem value="closed" className="hover:bg-red-100">Closed</SelectItem>
          </SelectContent>
        </Select>
      )}

      <h2 className="text-2xl sm:text-3xl font-bold text-blue-700 border-b-2 border-blue-200 pb-2">About the job</h2>
      <p className="text-gray-700 sm:text-lg leading-relaxed p-4 bg-white rounded-lg shadow-inner">{job?.description}</p>

      <h2 className="text-2xl sm:text-3xl font-bold text-pink-700 border-b-2 border-pink-200 pb-2">What we are looking for</h2>
      <MDEditor.Markdown
        source={job?.requirement}
        className="bg-transparent sm:text-lg p-4 bg-white rounded-lg shadow-inner text-gray-700"
      />
      {job?.recruiter_id !== user?.id && (
        <ApplyJobDrawer
          job={job}
          user={user}
          fetchJob={fnJob}
          applied={job?.applications?.find((ap) => ap.candidate_id === user.id)}
          className="w-full"
        />
      )}
      {loadingHiringStatus && <BarLoader width={"100%"} color="#36d7b7" />}
      {job?.applications?.length > 0 && job?.recruiter_id === user?.id && (
        <div className="flex flex-col gap-4 p-4 bg-white rounded-lg shadow-md">
          <h2 className="font-bold text-xl sm:text-2xl text-purple-700 mb-4 border-b-2 border-purple-200 pb-2">Applications</h2>
          {job?.applications.map((application) => {
            return (
              <ApplicationCard key={application.id} application={application} className="hover:shadow-xl transition-shadow" />
            );
          })}
        </div>
      )}
    </div>
  );
};

export default JobPage;