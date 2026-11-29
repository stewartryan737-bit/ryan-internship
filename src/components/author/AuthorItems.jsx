import React from "react";
import { Link } from "react-router-dom";


const AuthorItems = ({ nftCollection, authorImage }) => {
  return (
    <div className="de_tab_content">
      <div className="tab-1">
        <div className="row">
          {nftCollection.map((_item) => (
            <div
              className="col-lg-3 col-md-6 col-sm-6 col-xs-12"
              key={_item.nftId}
            >
              <div className="nft__item">
                <div className="author_list_pp">
                  <Link to={`/author/${_item.authorId}`}>
                    <img className="lazy" src={authorImage} alt="" />
                    <i className="fa fa-check"></i>
                  </Link>
                </div>
                <div className="nft__item_wrap">
                  <div className="nft__item_extra">
                    <div className="nft__item_buttons">
                      <button>Buy Now</button>
                      <div className="nft__item_share">
                        <h4>Share</h4>
                        <Link to={`https://www.facebook.com/sharer/sharer.php?u=${window.location.href}`} target="_blank" rel="noreferrer">
                          <i className="fa fa-facebook fa-lg"></i>
                        </Link>
                        <Link to={`https://twitter.com/intent/tweet?url=${window.location.href}`} target="_blank" rel="noreferrer">
                          <i className="fa fa-twitter fa-lg"></i>
                        </Link>
                        <Link to={`mailto:?subject=Check this out&body=${window.location.href}`}>
                          <i className="fa fa-envelope fa-lg"></i>
                        </Link>
                      </div>
                    </div>
                  </div>
                  <Link to={`/item-details/${_item.nftId}`}>
                    <img
                      src={_item.nftImage}
                      className="lazy nft__item_preview"
                      alt=""
                    />
                  </Link>
                </div>
                <div className="nft__item_info">
                  <Link to={`/item-details/${_item.nftId}`}>
                    <h4>{_item.title}</h4>
                  </Link>
                  <div className="nft__item_price">{_item.price} ETH</div>
                  <div className="nft__item_like">
                    <i className="fa fa-heart"></i>
                    <span>{_item.likes}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AuthorItems;
