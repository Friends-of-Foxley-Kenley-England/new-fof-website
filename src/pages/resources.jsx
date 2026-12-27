import { graphql } from "gatsby";
import Layout from "../components/layout";
import ExternalLink from "../components/external-link";
import * as style from "./resources.module.css";
import Seo from "../components/seo";
import { GetIconForFiletype } from "../helpers/get-icon-for-filetype";

const ResourcesIndex = ({ data, location }) => {
  const resourcesPageData = data.allContentfulResourcesPage?.nodes?.[0] || {};

  return (
    <Layout location={location}>
      <div className={style.resourcesPage}>
        <h1>{resourcesPageData.title}</h1>

        <p className={style.introduction}>{resourcesPageData?.subTitle}</p>

        <ul className={style.resourceList} role="list">
          {resourcesPageData?.resourceFiles?.map(resourceFile => {
            const icon = GetIconForFiletype(resourceFile.file?.contentType);
            return (
              <li key={resourceFile.id}>
                <ExternalLink href={resourceFile.url}>
                  <img
                    src={icon}
                    alt=""
                    width={32}
                    height={32}
                    className={style.fileIcon}
                  />
                  <span className={style.fileTitle}>{resourceFile.title}</span>
                </ExternalLink>
              </li>
            );
          })}
        </ul>
      </div>
    </Layout>
  );
};

export default ResourcesIndex;

export const pageQuery = graphql`
  query ResourcesPageQuery {
    allContentfulResourcesPage {
      nodes {
        title
        subTitle
        id
        resourceFiles {
          id
          file {
            contentType
            fileName
          }
          description
          title
          url
        }
      }
    }
  }
`;

export function Head({ location }) {
  return <Seo title="Resources" pathname={location?.pathname} />;
}
