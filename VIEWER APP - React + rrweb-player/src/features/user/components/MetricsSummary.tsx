import { Users, Clock, AlertTriangle, Zap } from "lucide-react";

const metrics = [
  {
    title: "Total Sessions",
    value: "2,847",
    change: "+12.5%",
    changeType: "positive",
    icon: Users,
  },
  {
    title: "Avg. Duration",
    value: "4m 32s",
    change: "+8.2%",
    changeType: "positive",
    icon: Clock,
  },
  {
    title: "Sessions with Errors",
    value: "163",
    change: "-15.3%",
    changeType: "positive",
    icon: AlertTriangle,
  },
  {
    title: "Custom Events",
    value: "8,924",
    change: "+23.1%",
    changeType: "positive",
    icon: Zap,
  },
];

export function MetricsSummary() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {metrics.map((metric) => (
        <div
          key={metric.title}
          className="bg-white shadow-sm border border-gray-200 rounded-xl p-6 flex items-center justify-between"
        >
          <div>
            <p className="text-sm font-medium text-gray-600">{metric.title}</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">
              {metric.value}
            </p>
            <p
              className={`text-sm mt-1 ${
                metric.changeType === "positive"
                  ? "text-green-600"
                  : "text-red-600"
              }`}
            >
              {metric.change} from last month
            </p>
          </div>
          <div className="p-3 bg-blue-50 rounded-lg flex items-center justify-center">
            <metric.icon className="h-6 w-6 text-blue-600" />
          </div>
        </div>
      ))}
    </div>
  );
}
