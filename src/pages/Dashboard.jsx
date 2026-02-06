import React, { useState } from 'react';
import ReactECharts from 'echarts-for-react';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';
import { stats } from '../services/mockData';

const Dashboard = () => {
    const [timeRange, setTimeRange] = useState('all'); // all, month, week, day

    const getTimeLabel = (range) => {
        switch (range) {
            case 'month': return 'Last 30 Days';
            case 'week': return 'Last 7 Days';
            case 'day': return 'Last 24 Hours';
            default: return 'All Time';
        }
    };

    const getStat = (obj) => obj[timeRange] || obj.all;

    // Chart Data preparation
    const gameTypeOptions = {
        tooltip: { trigger: 'item' },
        legend: { bottom: '0%', left: 'center' },
        series: [
            {
                name: 'Games Played',
                type: 'pie',
                radius: ['40%', '70%'],
                avoidLabelOverlap: false,
                itemStyle: {
                    borderRadius: 10,
                    borderColor: '#fff',
                    borderWidth: 2
                },
                label: { show: false, position: 'center' },
                emphasis: {
                    label: { show: true, fontSize: 20, fontWeight: 'bold' }
                },
                labelLine: { show: false },
                data: Object.entries(stats.gamesByType).map(([key, value]) => ({
                    value: getStat(value),
                    name: key
                }))
            }
        ]
    };

    const activityOptions = {
        tooltip: { trigger: 'axis' },
        grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
        xAxis: {
            type: 'category',
            boundaryGap: false,
            data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
        },
        yAxis: { type: 'value' },
        series: [
            {
                name: 'Players',
                type: 'line',
                smooth: true,
                areaStyle: { opacity: 0.3 },
                data: [120, 132, 101, 134, 90, 230, 210] // Mock trend data
            }
        ]
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
                    <p className="text-gray-500">Overview of NaKarte game statistics</p>
                </div>

                <div className="bg-white rounded-lg p-1 shadow-sm border border-gray-200 inline-flex">
                    {['all', 'month', 'week', 'day'].map((range) => (
                        <button
                            key={range}
                            onClick={() => setTimeRange(range)}
                            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${timeRange === range
                                    ? 'bg-indigo-50 text-indigo-600'
                                    : 'text-gray-600 hover:bg-gray-50'
                                }`}
                        >
                            {range === 'all' ? 'All Time' : range.charAt(0).toUpperCase() + range.slice(1)}
                        </button>
                    ))}
                </div>
            </div>

            {/* Live Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Active Connections"
                    value={stats.activeConnections.toLocaleString()}
                    icon={FiIcons.FiWifi}
                    color="blue"
                    live
                />
                <StatCard
                    title="Active Players"
                    value={stats.activePlayers.toLocaleString()}
                    icon={FiIcons.FiUser}
                    color="green"
                    live
                />
                <StatCard
                    title={`Total Players (${timeRange})`}
                    value={getStat(stats.totalPlayers).toLocaleString()}
                    icon={FiIcons.FiUsers}
                    color="purple"
                />
                <StatCard
                    title={`Total Games (${timeRange})`}
                    value={getStat(stats.totalGames).toLocaleString()}
                    icon={FiIcons.FiPlayCircle}
                    color="orange"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Game Distribution */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">Game Type Distribution</h3>
                    <ReactECharts option={gameTypeOptions} style={{ height: '300px' }} />
                </div>

                {/* Activity Trend */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">Player Activity Trend</h3>
                    <ReactECharts option={activityOptions} style={{ height: '300px' }} />
                </div>
            </div>

            {/* Detailed Game Stats */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100">
                    <h3 className="text-lg font-bold text-gray-800">Game Statistics Breakdown</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 text-gray-600 text-sm">
                            <tr>
                                <th className="px-6 py-3 font-medium">Game Type</th>
                                <th className="px-6 py-3 font-medium">Games Played ({getTimeLabel(timeRange)})</th>
                                <th className="px-6 py-3 font-medium">Growth</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {Object.entries(stats.gamesByType).map(([type, data]) => (
                                <tr key={type} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4 font-medium text-gray-800">{type}</td>
                                    <td className="px-6 py-4 text-gray-600">{getStat(data).toLocaleString()}</td>
                                    <td className="px-6 py-4">
                                        <span className="inline-flex items-center text-green-600 text-sm font-medium bg-green-50 px-2 py-1 rounded">
                                            <SafeIcon icon={FiIcons.FiTrendingUp} className="mr-1" /> +{(Math.random() * 10).toFixed(1)}%
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

const StatCard = ({ title, value, icon, color, live }) => {
    const colors = {
        blue: 'bg-blue-50 text-blue-600',
        green: 'bg-green-50 text-green-600',
        purple: 'bg-purple-50 text-purple-600',
        orange: 'bg-orange-50 text-orange-600',
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
                    <h3 className="text-2xl font-bold text-gray-800">{value}</h3>
                    {live && (
                        <span className="flex items-center gap-1 mt-2 text-xs font-medium text-green-600">
                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                            Live Now
                        </span>
                    )}
                </div>
                <div className={`p-3 rounded-lg ${colors[color]}`}>
                    <SafeIcon icon={icon} className="text-xl" />
                </div>
            </div>
        </div>
    );
};

export default Dashboard;