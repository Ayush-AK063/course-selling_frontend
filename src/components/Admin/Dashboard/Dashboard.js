import React, { useEffect } from "react";
import Sidebar from "../Sidebar";
import { RiArrowDownLine, RiArrowUpLine } from "react-icons/ri";
import { DoughnutChart, LineChart } from "./Chart";
import { useDispatch, useSelector } from "react-redux";
import { getDashboardStats } from "../../../redux/actions/admin";

const Databox = ({ title, qty, qtyPercentage, profit }) => {
  return (
    <div
      className="w-full md:w-[20%] p-8 rounded-lg"
      style={{ boxShadow: "-2px 0 10px rgba(107,70,193,0.5)" }}
    >
      <p>{title}</p>

      <div className="flex items-center space-x-6">
        <p className="text-2xl font-bold">{qty}</p>

        <div className="flex">
          <p>{`${qtyPercentage}%`}</p>
          {profit ? (
            <RiArrowUpLine className="text-green-500" />
          ) : (
            <RiArrowDownLine className="text-red-500" />
          )}
        </div>
      </div>
      <p className="opacity-60">Since Last Month</p>
    </div>
  );
};

const Bar = ({ title, value, profit }) => {
  // Clamp the bar width to 100% max, but show the actual value on the right
  const barWidth = value > 100 ? 100 : value;
  return (
    <div className="py-4 md:px-16">
      <h1 className="mb-2 text-sm font-bold">{title}</h1>
      <div className="flex items-center w-full">
        <p className="mr-1">{profit ? "0%" : `-${value}%`}</p>
        <div className="w-full h-2 bg-gray-200 rounded-full">
          <div
            className="h-2 bg-purple-500 rounded-full"
            style={{ width: `${barWidth}%` }}
          ></div>
        </div>
        <p>{`${value}%`}</p>
      </div>
    </div>
  );
};

const Dashboard = () => {
  const dispatch = useDispatch();

  const {
    stats,
    viewsCount,
    usersCount,
    subscriptionCount,
    viewsPercentage,
    usersPercentage,
    subscriptionPercentage,
    usersProfit,
    viewsProfit,
    subscriptionProfit,
  } = useSelector((state) => state.admin);

  useEffect(() => {
    dispatch(getDashboardStats());
  }, [dispatch]);

  return (
    <div className="h-full">
      <div className="flex flex-col md:flex-row">
        {/* Main Content Section */}
        <div className="w-full md:w-[80%] h-auto rounded-sm shadow-sm py-16 px-4 md:px-0 box-border">
          <p className="text-center opacity-50">
            {stats && stats[11]
              ? `Last Change was on ${
                  String(new Date(stats[11].createdAt)).split("G")[0]
                }`
              : "Loading stats..."}
          </p>

          <h1 className="mb-16 text-2xl font-bold text-center md:text-left md:ml-8">
            Dashboard
          </h1>

          <div className="flex flex-col md:flex-row justify-evenly min-h-24">
            <Databox
              title="Views"
              qty={viewsCount}
              qtyPercentage={viewsPercentage}
              profit={viewsProfit}
            />
            <Databox
              title="Users"
              qty={usersCount}
              qtyPercentage={usersPercentage}
              profit={usersProfit}
            />
            <Databox
              title="Subscription"
              qty={subscriptionCount}
              qtyPercentage={subscriptionPercentage}
              profit={subscriptionProfit}
            />
          </div>

          {/* Views Graph Section */}
          <div
            className="mt-4 rounded-lg md:m-8 md:mt-16 md:p-8"
            style={{ boxShadow: "-2px 0 10px rgba(107,70,193,0.5)" }}
          >
            <h1 className="font-bold text-center text-md md:text-left">
              Views Graph
            </h1>

            {/* Line Graph Here */}

            <LineChart views={stats && stats.length > 0 ? stats.map((item) => item.views) : []} />
          </div>

          <div className="flex flex-col p-4 md:flex-row">
            <div className="w-full md:w-[70%] max-w-70%">
              <h1 className="my-8 font-bold text-center text-md md:text-left md:ml-12">
                Progress Bar
              </h1>

              <Bar profit={viewsProfit} title="views" value={viewsPercentage} />
              <Bar profit={usersProfit} title="Users" value={usersPercentage} />
              <Bar
                profit={subscriptionProfit}
                title="Subscription"
                value={subscriptionPercentage}
              />
            </div>

            <div className="box-border w-full md:w-[30%] py-4 md:p-4">
              <h1 className="mt-4 mb-4 font-bold text-center text-md">Users</h1>

              {/* Doughnut graph */}
              <DoughnutChart
                users={[subscriptionCount, usersCount - subscriptionCount]}
              />
            </div>
          </div>
        </div>

        {/* Sidebar Section */}
        <div className="flex flex-col w-full md:w-[20%] h-auto">
          <Sidebar />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
