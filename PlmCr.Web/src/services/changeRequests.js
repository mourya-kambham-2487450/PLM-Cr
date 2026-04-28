import client from "./apiClient";

export const getChangeRequests = async () => (await client.get("/changerequests")).data;
export const createChangeRequest = async (data) => {
    const res = await client.post("/changerequests", data);
    return res.data;
};
export const updateChangeRequestStatus = async (id, newStatus) =>
    (await client.patch(`/changerequests/${id}/status`, JSON.stringify(newStatus), { headers: { "Content-Type": "application/json" } })).data;
export const getFilteredChangeRequests = async (status, sort) => (await client.get("/changerequests/filter", { params: { status, sort } })).data;
export const getTopArtifacts = async (topN = 3) => (await client.get("/changerequests/top-artifacts", { params: { topN } })).data;
export const getStatusCounts = async () => {
    try {
        const res = await client.get("/changerequests/status-counts");
        return typeof res.data === 'object' && !Array.isArray(res.data) ? res.data : {};
    } catch {
        return {};
    }
};

export const getTraceLinks = async () => {
    try {
        return (await client.get("/traceLinks")).data;
    } catch {
        return [];
    }
};

export const getArtifacts = async () => {
    try {
        return (await client.get("/artifacts")).data;
    } catch { return []; }
};

export const createTraceLink = async (changeRequestId, artifactId) => {
    return (await client.post("/tracelinks", { changeRequestId, artifactId })).data;
};