import { PaginatedGQLQueryDto, Resolvers } from "@maioradv/client-core";

export const dashboardsResolvers:Resolvers<['dashboards'],['removeDashboards']> = {
  query:{
    dashboards:{
      name:'dashboards',
      query: `query DashboardList($limit: Int, $after: Int, $before: Int, $sorting: String){
        dashboards(limit: $limit, after: $after, before: $before, sorting: $sorting){
          edges {
            node {
              id
            }
            cursor
          }
          nodes {
            id
            slug
            domain
            name
            plan
            config
            api
            masterToken
            dashboardTypeId
            createdAt
            updatedAt
          }
          meta {
            startCursor
            endCursor
            hasNextPage
            hasPreviousPage
          }
        }
      }`,
    },
  },
  mutation:{
    removeDashboards:{
      name:'removeDashboards',
      query: `mutation DashboardDelete($id: [Int!]!){
        removeDashboard(id: $id) {
          count
        }
      }`,
    },   
  }
}

export type QueryDashboardGQLDto = PaginatedGQLQueryDto